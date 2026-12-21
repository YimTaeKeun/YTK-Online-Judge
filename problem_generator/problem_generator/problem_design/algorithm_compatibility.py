"""
알고리즘 별 호환 알고리즘들을 정의 합니다.
또한, 양방향 매핑을 정의합니다.
"""

COMPATIBILITY_RULES: dict[str, list[str]] = {

    # ========================================
    # 1. Implementation
    # ========================================

    "Basic Implementation": [
        "Basic Mathematics",
        "Basic Sorting",
        "Basic Brute Force",
        "Hash Map",
        "Hash Set",
        "Basic Prefix Sum",
    ],

    "Simulation": [
        "Basic Sorting",
        "Custom Sorting",
        "Basic Greedy",
        "Queue",
        "Deque",
        "Priority Queue",
        "Hash Map",
        "Hash Set",
        "Basic Brute Force",
        "Bitmasking",
    ],

    "String Manipulation": [
        "Basic Sorting",
        "Custom Sorting",
        "Stack",
        "Hash Map",
        "Hash Set",
        "Basic Brute Force",
        "Basic Dynamic Programming",
        "LCS",
    ],

    "Parsing": [
        "Stack",
        "Queue",
        "Hash Map",
        "Simulation",
    ],

    "Grid Simulation": [
        "BFS",
        "DFS",
        "Multi-source BFS",
        "Basic Brute Force",
        "Combination Search",
        "Backtracking",
        "2D Prefix Sum",
        "2D Difference Array",
    ],

    # ========================================
    # 2. Mathematics
    # ========================================

    "Basic Mathematics": [
        "Basic Brute Force",
        "Basic Sorting",
        "Basic Greedy",
        "Basic Dynamic Programming",
        "Basic Prefix Sum",
        "Basic Binary Search",
    ],

    "GCD": [
        "LCM",
        "Basic Brute Force",
        "Basic Greedy",
        "Basic Prefix Sum",
        "Basic Segment Tree",
    ],

    "LCM": [
        "Basic Brute Force",
        "Combination Search",
    ],

    "Primality Test": [
        "Basic Brute Force",
        "Permutation Search",
        "Combination Search",
        "Backtracking",
        "Hash Set",
    ],

    "Sieve of Eratosthenes": [
        "Basic Prefix Sum",
        "Basic Brute Force",
        "Basic Dynamic Programming",
        "Hash Set",
        "Basic Binary Search",
    ],

    "Modular Arithmetic": [
        "Basic Dynamic Programming",
        "Grid DP",
        "Combinatorics",
        "Bitmask DP",
        "Basic Prefix Sum",
        "Digit DP",
    ],

    "Combinatorics": [
        "Basic Dynamic Programming",
        "Grid DP",
        "Basic Brute Force",
        "Bitmasking",
        "Tree DP",
        "Interval DP",
    ],

    # ========================================
    # 3. Sorting
    # ========================================

    "Basic Sorting": [
        "Basic Greedy",
        "Interval Scheduling",
        "Basic Binary Search",
        "Lower Bound",
        "Upper Bound",
        "Basic Prefix Sum",
        "Priority Queue",
        "Basic Brute Force",
        "Parametric Search",
        "Meet in the Middle",
        "Disjoint Set Union",
        "Minimum Spanning Tree",
    ],

    "Custom Sorting": [
        "Basic Greedy",
        "Interval Scheduling",
        "Priority Queue",
        "Hash Map",
        "LIS",
        "Disjoint Set Union",
    ],

    "Counting Sort": [
        "Basic Prefix Sum",
        "Basic Greedy",
        "Basic Mathematics",
    ],

    "Coordinate Compression": [
        "Basic Segment Tree",
        "Lazy Propagation Segment Tree",
        "Fenwick Tree",
        "Difference Array",
        "Basic Prefix Sum",
        "LIS",
        "Disjoint Set Union",
    ],

    # ========================================
    # 4. Brute Force
    # ========================================

    "Basic Brute Force": [
        "BFS",
        "DFS",
        "Basic Prefix Sum",
        "2D Prefix Sum",
        "Hash Map",
        "Hash Set",
        "Bitmasking",
    ],

    "Permutation Search": [
        "Simulation",
        "Grid Simulation",
        "Basic Mathematics",
        "Bitmasking",
        "Floyd-Warshall",
    ],

    "Combination Search": [
        "BFS",
        "DFS",
        "Multi-source BFS",
        "Basic Prefix Sum",
        "2D Prefix Sum",
        "Bitmasking",
        "Disjoint Set Union",
    ],

    "Backtracking": [
        "Bitmasking",
        "Hash Set",
        "Basic Mathematics",
        "BFS",
        "Connected Components",
    ],

    "Meet in the Middle": [
        "Basic Binary Search",
        "Lower Bound",
        "Upper Bound",
        "Hash Map",
        "Bitmasking",
        "Knapsack",
    ],

    # ========================================
    # 5. Greedy
    # ========================================

    "Basic Greedy": [
        "Priority Queue",
        "Stack",
        "Deque",
        "Hash Map",
        "Basic Prefix Sum",
        "Parametric Search",
        "Disjoint Set Union",
    ],

    "Interval Scheduling": [
        "Priority Queue",
        "Basic Binary Search",
        "Lower Bound",
        "Upper Bound",
        "Basic Dynamic Programming",
    ],

    "Huffman Coding": [
        "Priority Queue",
        "Hash Map",
        "Basic Sorting",
        "String Manipulation",
    ],

    # ========================================
    # 6. Binary Search
    # ========================================

    "Basic Binary Search": [
        "Basic Prefix Sum",
        "Basic Dynamic Programming",
        "LIS",
        "Basic Segment Tree",
    ],

    "Lower Bound": [
        "Basic Prefix Sum",
        "LIS",
        "Basic Dynamic Programming",
        "Fenwick Tree",
    ],

    "Upper Bound": [
        "Basic Prefix Sum",
        "Basic Dynamic Programming",
        "Fenwick Tree",
    ],

    "Parametric Search": [
        "BFS",
        "DFS",
        "Dijkstra",
        "Disjoint Set Union",
        "Basic Prefix Sum",
        "2D Prefix Sum",
        "Basic Dynamic Programming",
        "Bipartite Matching",
        "Priority Queue",
    ],

    "Parallel Binary Search": [
        "Disjoint Set Union",
        "Fenwick Tree",
        "Basic Segment Tree",
        "Lazy Propagation Segment Tree",
    ],

    # ========================================
    # 7. Prefix Sum
    # ========================================

    "Basic Prefix Sum": [
        "Hash Map",
        "Basic Dynamic Programming",
        "Interval DP",
        "Deque",
        "Monotonic Stack",
    ],

    "2D Prefix Sum": [
        "Grid DP",
        "Basic Binary Search",
        "Backtracking",
    ],

    "Difference Array": [
        "Basic Greedy",
        "Parametric Search",
        "Fenwick Tree",
        "Basic Dynamic Programming",
    ],

    "2D Difference Array": [
        "2D Prefix Sum",
        "Parametric Search",
        "Basic Brute Force",
    ],

    "Prefix XOR": [
        "Hash Map",
        "Hash Set",
        "Bitmasking",
        "Basic Segment Tree",
        "Fenwick Tree",
    ],

    # ========================================
    # 8. Graph Theory
    # ========================================

    "DFS": [
        "Bitmasking",
        "Hash Set",
        "Tree DP",
        "Basic Dynamic Programming",
        "Basic Segment Tree",
        "Fenwick Tree",
        "Basic Greedy",
    ],

    "BFS": [
        "Bitmasking",
        "Hash Set",
        "Basic Dynamic Programming",
        "Grid DP",
        "Basic Greedy",
    ],

    "Multi-source BFS": [
        "BFS",
        "Bitmasking",
        "Basic Dynamic Programming",
        "Combination Search",
    ],

    "Dijkstra": [
        "Priority Queue",
        "Bitmasking",
        "Basic Dynamic Programming",
        "Bitmask DP",
        "Basic Greedy",
    ],

    "Bellman-Ford": [
        "DFS",
        "BFS",
        "Basic Dynamic Programming",
        "SCC",
    ],

    "Floyd-Warshall": [
        "Bitmask DP",
        "Basic Brute Force",
        "Combination Search",
        "Basic Dynamic Programming",
    ],

    "0-1 BFS": [
        "Deque",
        "Bitmasking",
        "Grid Simulation",
    ],

    "Connected Components": [
        "Basic Greedy",
        "Knapsack",
        "Combinatorics",
        "Hash Map",
    ],

    "Topological Sorting": [
        "Basic Dynamic Programming",
        "Priority Queue",
        "Basic Greedy",
        "SCC",
        "Bitmask DP",
    ],

    "Minimum Spanning Tree": [
        "Disjoint Set Union",
        "Priority Queue",
        "Parametric Search",
        "DFS",
    ],

    "SCC": [
        "Basic Dynamic Programming",
        "Basic Greedy",
        "Bitmask DP",
    ],

    "Bipartite Matching": [
        "Basic Binary Search",
        "Basic Greedy",
        "DFS",
        "Basic Brute Force",
    ],

    # ========================================
    # 9. Dynamic Programming
    # ========================================

    "Basic Dynamic Programming": [
        "Hash Map",
        "Priority Queue",
        "Deque",
        "Bitmasking",
        "Basic Segment Tree",
        "Fenwick Tree",
    ],

    "Grid DP": [
        "Bitmasking",
        "Basic Prefix Sum",
        "Difference Array",
    ],

    "Knapsack": [
        "Disjoint Set Union",
        "Bitmasking",
        "Combination Search",
        "Hash Map",
    ],

    "LIS": [
        "Basic Segment Tree",
        "Fenwick Tree",
        "Basic Sorting",
    ],

    "LCS": [
        "Basic Greedy",
        "LIS",
        "Hash Map",
    ],

    "Interval DP": [
        "Basic Sorting",
        "Basic Mathematics",
    ],

    "Tree DP": [
        "Basic Greedy",
        "Knapsack",
        "Priority Queue",
        "Bitmasking",
        "Basic Segment Tree",
    ],

    "Bitmask DP": [
        "Bitmasking",
        "BFS",
        "Combinatorics",
        "Hash Map",
    ],

    "Digit DP": [
        "Bitmasking",
        "String Manipulation",
        "Combinatorics",
    ],

    # ========================================
    # 10. Data Structures
    # ========================================

    "Stack": [
        "Basic Greedy",
        "Basic Mathematics",
        "Simulation",
    ],

    "Queue": [
        "Hash Map",
        "Priority Queue",
        "Basic Greedy",
    ],

    "Deque": [
        "Basic Greedy",
        "Basic Dynamic Programming",
        "Parametric Search",
    ],

    "Hash Map": [
        "Basic Sorting",
        "Basic Greedy",
        "Bitmasking",
        "Disjoint Set Union",
    ],

    "Hash Set": [
        "Basic Greedy",
        "Bitmasking",
        "Disjoint Set Union",
    ],

    "Priority Queue": [
        "Disjoint Set Union",
        "Basic Dynamic Programming",
    ],

    "Bitmasking": [
        "Combinatorics",
        "Basic Brute Force",
    ],

    "Disjoint Set Union": [
        "Basic Greedy",
        "Basic Sorting",
        "Knapsack",
    ],

    "Monotonic Stack": [
        "Basic Greedy",
        "Basic Dynamic Programming",
        "Basic Prefix Sum",
    ],

    "Basic Segment Tree": [
        "Basic Dynamic Programming",
        "Basic Sorting",
        "DFS",
    ],

    "Lazy Propagation Segment Tree": [
        "DFS",
        "Basic Dynamic Programming",
        "Basic Greedy",
    ],

    "Fenwick Tree": [
        "Basic Sorting",
        "Basic Dynamic Programming",
        "DFS",
    ],
}

from collections import defaultdict


def build_compatibility_map(
    rules: dict[str, list[str]]
) -> dict[str, set[str]]:

    compatibility = defaultdict(set)

    for primary, secondary_list in rules.items():
        for secondary in secondary_list:

            if primary == secondary:
                continue

            compatibility[primary].add(secondary)
            compatibility[secondary].add(primary)

    return dict(compatibility)


COMPATIBILITY_MAP = build_compatibility_map(
    COMPATIBILITY_RULES
)