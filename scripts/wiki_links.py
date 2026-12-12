from __future__ import annotations

import re
from collections.abc import Iterable
from urllib.parse import quote, unquote

_WIKI_LINK = re.compile(r"\[\[([^|\]\n]+)(?:\|([^\]\n]+))?\]\]")

_WIKI_URL = re.compile(r"(\]\()https://github\.com/GoyGram/GoyGram/wiki/([^\s)]+)\)", re.IGNORECASE)


def render_wiki_links(markdown: str, page_names: Iterable[str]) -> str:
    pages = {page.replace(" ", "-").casefold(): page for page in page_names}

    def target(value: str) -> tuple[str, str] | None:
        name, separator, anchor = value.strip().partition("#")
        page = pages.get(name.replace(" ", "-").casefold())
        return (page, separator + quote(anchor, safe="-._~")) if page is not None else None

    def replace(match: re.Match[str]) -> str:
        left, right = match.groups()
        if right is None:
            path = target(left)
            label = left.replace("-", " ").strip()
        elif (path := target(right)) is not None:
            label = left.strip()
        else:
            path = target(left)
            label = right.strip()
        if path is None:
            return match.group(0)
        return "[" + label + "](/docs/" + quote(path[0], safe="-._~") + path[1] + ")"

    def replace_url(match: re.Match[str]) -> str:
        path = target(unquote(match.group(2)))
        if path is None:
            return match.group(0)
        return match.group(1) + "/docs/" + quote(path[0], safe="-._~") + path[1] + ")"

    return _WIKI_URL.sub(replace_url, _WIKI_LINK.sub(replace, markdown))
