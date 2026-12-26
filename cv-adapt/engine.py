"""Ask whichever model the owner configured. There is no default engine. In config.toml:

    [engine]                                   # any command line agent
    type = "command"
    command = ["my-agent", "--model", "{model}"]
    schema_args = ["--json-schema", "{schema}"]  # optional: added when a JSON shape is required
    model = "large"
    judges = ["large", "small"]                # models that score a resume, default: [model]

    [engine]                                   # any OpenAI-compatible endpoint
    type = "openai"
    base_url = "http://127.0.0.1:8080/v1"
    api_key_env = "MY_KEY"                     # optional: name of the variable that holds the key
    model = "my-model"

{model}, {system} and {schema} are replaced in the command. Without {system} the instructions go first on stdin; without
schema_args the schema is written after them.
"""
import json
import os
import re
import subprocess
import tempfile
import urllib.request

import common


class EngineError(Exception):
    pass


def settings():
    engine = common.config().get("engine") or {}
    if engine.get("type") not in ("command", "openai"):
        raise EngineError('no engine configured: set [engine] type = "command" or "openai" in config.toml')
    return engine


def judges():
    engine = settings()
    return engine.get("judges") or [engine.get("model", "")]


def parse(answer):
    """The JSON object of an answer: bare, inside prose or a code block, or wrapped by an agent's own JSON output."""
    found = re.search(r"\{.*\}", answer, re.S)
    if not found:
        raise EngineError("no JSON in the answer: " + answer[:200])
    try:
        data = json.loads(found[0])
    except ValueError as error:
        raise EngineError("unreadable JSON in the answer: " + answer[:200]) from error
    return data["structured_output"] if isinstance(data.get("structured_output"), dict) else data


def ask(system, text, schema=None, model=None, timeout=600):
    engine = settings()
    model = model or engine.get("model", "")
    if schema and not (engine["type"] == "command" and engine.get("schema_args")):
        system += "\n\nReply with one JSON object only, valid against this JSON schema:\n" + json.dumps(schema)
    answer = _command(engine, system, text, schema, model, timeout) if engine["type"] == "command" else \
        _openai(engine, system, text, model, timeout)
    return parse(answer)


def _command(engine, system, text, schema, model, timeout):
    command = list(engine.get("command") or [])
    if not command:
        raise EngineError("the engine command is empty")
    if not any("{system}" in part for part in command):
        text = system + "\n\n" + text
    if schema:
        command += engine.get("schema_args", [])
    values = {"{model}": model, "{system}": system, "{schema}": json.dumps(schema)}
    argv = [re.sub(r"\{(?:model|system|schema)\}", lambda m: values[m[0]], part) for part in command]
    with tempfile.TemporaryDirectory() as empty:  # an agent started here finds no project to read
        try:
            run = subprocess.run(argv, input=text, capture_output=True, text=True, timeout=timeout, cwd=empty)
        except (OSError, subprocess.TimeoutExpired) as error:
            raise EngineError(f"{argv[0]}: {type(error).__name__}") from error
    if run.returncode:
        raise EngineError(f"{argv[0]} exited {run.returncode}: {(run.stderr or run.stdout)[-300:].strip()}")
    return run.stdout


def _openai(engine, system, text, model, timeout):
    if not engine.get("base_url") or not model:
        raise EngineError("an openai engine needs base_url and model")
    headers = {"Content-Type": "application/json"}
    if variable := engine.get("api_key_env"):
        if not os.environ.get(variable):
            raise EngineError(f"the variable {variable} is not set")
        headers["Authorization"] = f"Bearer {os.environ[variable]}"
    body = {"model": model, "messages": [{"role": "system", "content": system}, {"role": "user", "content": text}]}
    request = urllib.request.Request(engine["base_url"].rstrip("/") + "/chat/completions", json.dumps(body).encode(), headers)
    try:
        with urllib.request.urlopen(request, timeout=timeout) as answer:
            return json.load(answer)["choices"][0]["message"]["content"]
    except (OSError, ValueError, KeyError, IndexError) as error:
        raise EngineError(f"{engine['base_url']}: {type(error).__name__}: {str(error)[:200]}") from error
