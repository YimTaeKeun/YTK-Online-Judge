from dataclasses import dataclass, field
from enum import IntEnum


class Grade(IntEnum):
    BASIC = 1
    INTERMEDIATE = 2
    ADVANCED = 3
    EXPERT = 4


@dataclass
class AlgorithmNode:
    name: str
    grade: Grade | None = None
    children: list["AlgorithmNode"] = field(default_factory=list)

    parent: "AlgorithmNode | None" = field(
        default=None,
        repr=False,
        compare=False
    )

    def __post_init__(self):
        for child in self.children:
            child.parent = self

    @property
    def is_leaf(self) -> bool:
        return not self.children

    def get_leaves(self) -> list["AlgorithmNode"]:
        if self.is_leaf:
            return [self]

        return [
            leaf
            for child in self.children
            for leaf in child.get_leaves()
        ]

    def get_path(self) -> list[str]:
        path = []
        current = self

        while current is not None:
            path.append(current.name)
            current = current.parent

        return path[::-1]

    def get_category(self) -> str:
        path = self.get_path()
        return path[1] if len(path) > 1 else path[0]