"""Read I11 JSON, keeping the data format separate from its producer."""
import json
import math

PREVIOUS = (
    "1.1.0", "1.1.1", "1.2.0", "1.2.1", "1.2.2", "1.2.3",
    "1.3.0", "1.3.1", "1.3.2", "1.3.3", "1.3.4", "1.3.5",
    "1.4.0", "1.4.1", "1.4.2", "1.5.0", "1.5.1", "1.5.2", "1.6.0",
    "1.6.1", "1.7.0", "1.8.0", "1.8.1", "1.8.2", "1.9.0", "1.9.1",
    "1.9.2", "1.10.0", "1.11.0", "1.11.1", "1.12.0", "1.12.1", "1.12.2",
)
LAB = ("MULE-M", "1.21.6")
WEB = ("mule-m-science", "1.9.0")


LAB_READERS = (LAB, ("MULE-M", "1.21.5"), ("MULE-M", "1.21.4"), ("MULE-M", "1.21.3"), ("MULE-M", "1.21.2"), ("MULE-M", "1.21.1"), ("MULE-M", "1.21.0"), ("MULE-M", "1.20.0"), ("MULE-M", "1.19.0"), ("MULE-M", "1.18.1"), ("MULE-M", "1.18.0"), ("MULE-M", "1.17.1"), ("MULE-M", "1.17.0"), ("MULE-M", "1.16.0"), ("MULE-M", "1.15.0"), ("MULE-M", "1.14.1"), ("MULE-M", "1.14.0"), ("MULE-M", "1.13.0"), ("MULE-M", "1.13.0-rc.1"), ("MULE-M", "1.13.0-rc.2"), ("MULE-M", "1.13.0-rc.3"))
WEB_READERS = (WEB, ("mule-m-science", "1.8.0"), ("mule-m-science", "1.8.0-rc.1"), ("mule-m-science", "1.8.0-rc.2"), ("mule-m-science", "1.8.0-rc.3"))


def members(entries):
    obj = dict(entries)
    if len(entries) != len(obj):
        raise ValueError("Duplicate JSON member")
    return obj


def read(path, size, number=float):
    with path.open("rb") as stream:
        raw = stream.read(size + 1)
    if len(raw) > size:
        raise ValueError("File exceeds size limit")

    def finite(token):
        value = number(token)
        if not math.isfinite(value):
            raise ValueError("Expected finite number")
        return value

    return json.loads(raw.decode("utf-8-sig"), object_pairs_hook=members,
                      parse_float=finite, parse_constant=finite)


def producer(data, schema):
    version = data["version"]
    if not isinstance(version, str):
        raise ValueError("Missing version")
    study = schema == "I11-study/1"
    if "producer" not in data:
        if version in (PREVIOUS[2:] if study else PREVIOUS):
            if (data.get("format") == schema if study else "format" not in data):
                return "archive"
    elif data.get("format") == schema:
        pair = (data["producer"], version)
        if pair in LAB_READERS or (schema == "I11-ORd-fixed/1" and pair in WEB_READERS):
            return pair[0]
    raise ValueError("Unsupported format, producer or version")
