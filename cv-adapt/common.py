"""Where the owner's data lives, and how it is read. The code holds no fact, no name and no company."""
import functools
import os
import pathlib
import sys
import tomllib

HERE = pathlib.Path(__file__).resolve().parent
INSTANCE = pathlib.Path(os.environ.get("CV_INSTANCE") or HERE.parent / "instance").expanduser().resolve()


@functools.cache
def load(name):
    path = INSTANCE / name
    if not path.exists():
        sys.exit(f"{path} is missing. Copy {HERE / 'example'} to {HERE.parent / 'instance'} and edit it, "
                 "or set CV_INSTANCE to another folder.")
    return tomllib.loads(path.read_text())


def config():
    return load("config.toml")


def facts():
    return load("facts.toml")


def frame():
    return load("frame.toml")


def market():
    return load("market.toml")


def languages():
    return config().get("languages", ["en"])


def folder(*parts):
    path = INSTANCE.joinpath(*parts)
    path.mkdir(parents=True, exist_ok=True)
    return path
