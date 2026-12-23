from problem_generator.problem_design.algorithm_node import AlgorithmNode, Grade

Node = AlgorithmNode

BASIC = Grade.BASIC
INTERMEDIATE = Grade.INTERMEDIATE
ADVANCED = Grade.ADVANCED
EXPERT = Grade.EXPERT


ALGORITHM_TREE = Node(
    "Algorithms",
    children=[

        # 1. Implementation
        Node("Implementation", children=[
            Node("Basic Implementation", BASIC),
            Node("Simulation", BASIC),
            Node("String Manipulation", BASIC),
            Node("Parsing", INTERMEDIATE),
            Node("Grid Simulation", INTERMEDIATE),
        ]),

        # 2. Mathematics
        Node("Mathematics", children=[
            Node("Basic Mathematics", BASIC),
            Node("Number Theory", children=[
                Node("GCD", BASIC),
                Node("LCM", BASIC),
                Node("Primality Test", BASIC),
                Node("Sieve of Eratosthenes", INTERMEDIATE),
                Node("Modular Arithmetic", INTERMEDIATE),
            ]),
            Node("Combinatorics", INTERMEDIATE),
        ]),

        # 3. Sorting
        Node("Sorting", children=[
            Node("Basic Sorting", BASIC),
            Node("Custom Sorting", INTERMEDIATE),
            Node("Counting Sort", INTERMEDIATE),
            Node("Coordinate Compression", INTERMEDIATE),
        ]),

        # 4. Brute Force
        Node("Brute Force", children=[
            Node("Basic Brute Force", BASIC),
            Node("Permutation Search", INTERMEDIATE),
            Node("Combination Search", INTERMEDIATE),
            Node("Backtracking", INTERMEDIATE),
            Node("Meet in the Middle", ADVANCED),
        ]),

        # 5. Greedy
        Node("Greedy", children=[
            Node("Basic Greedy", INTERMEDIATE),
            Node("Interval Scheduling", INTERMEDIATE),
            Node("Huffman Coding", ADVANCED),
        ]),

        # 6. Binary Search
        Node("Binary Search", children=[
            Node("Basic Binary Search", INTERMEDIATE),
            Node("Lower Bound", INTERMEDIATE),
            Node("Upper Bound", INTERMEDIATE),
            Node("Parametric Search", ADVANCED),
            Node("Parallel Binary Search", EXPERT),
        ]),

        # 7. Prefix Sum
        Node("Prefix Sum", children=[
            Node("Basic Prefix Sum", INTERMEDIATE),
            Node("2D Prefix Sum", INTERMEDIATE),
            Node("Difference Array", ADVANCED),
            Node("2D Difference Array", ADVANCED),
            Node("Prefix XOR", INTERMEDIATE),
        ]),

        # 8. Graph Theory
        Node("Graph Theory", children=[
            Node("Graph Traversal", children=[
                Node("DFS", INTERMEDIATE),
                Node("BFS", INTERMEDIATE),
                Node("Multi-source BFS", ADVANCED),
            ]),

            Node("Shortest Path", children=[
                Node("Dijkstra", ADVANCED),
                Node("Bellman-Ford", ADVANCED),
                Node("Floyd-Warshall", ADVANCED),
                Node("0-1 BFS", ADVANCED),
            ]),

            Node("Connected Components", INTERMEDIATE),
            Node("Topological Sorting", ADVANCED),
            Node("Minimum Spanning Tree", ADVANCED),
            Node("SCC", EXPERT),
            Node("Bipartite Matching", EXPERT),
        ]),

        # 9. Dynamic Programming
        Node("Dynamic Programming", children=[
            Node("Basic Dynamic Programming", INTERMEDIATE),
            Node("Grid DP", INTERMEDIATE),
            Node("Knapsack", ADVANCED),
            Node("LIS", ADVANCED),
            Node("LCS", ADVANCED),
            Node("Interval DP", ADVANCED),
            Node("Tree DP", ADVANCED),
            Node("Bitmask DP", ADVANCED),
            Node("Digit DP", EXPERT),
        ]),

        # 10. Data Structures
        Node("Data Structures", children=[
            Node("Stack", INTERMEDIATE),
            Node("Queue", INTERMEDIATE),
            Node("Deque", INTERMEDIATE),
            Node("Hash Map", INTERMEDIATE),
            Node("Hash Set", INTERMEDIATE),
            Node("Priority Queue", INTERMEDIATE),
            Node("Bitmasking", INTERMEDIATE),
            Node("Disjoint Set Union", ADVANCED),
            Node("Monotonic Stack", ADVANCED),
            Node("Segment Tree", children=[
                Node("Basic Segment Tree", EXPERT),
                Node("Lazy Propagation Segment Tree", EXPERT),
            ]),
            Node("Fenwick Tree", EXPERT),
        ]),
    ]
)