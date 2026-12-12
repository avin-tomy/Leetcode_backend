import sys
from collections import deque


def can_finish(num_courses, prerequisites):
    # prerequisites is a list of [a, b]: course b must be taken before course a.
    # Return True if every course can be completed.
    # Kahn's algorithm: repeatedly take courses with no remaining prerequisites.
    # If a cycle exists, some courses never reach zero and can't all be taken.
    graph = [[] for _ in range(num_courses)]
    indegree = [0] * num_courses
    for course, pre in prerequisites:
        graph[pre].append(course)
        indegree[course] += 1
    queue = deque(i for i in range(num_courses) if indegree[i] == 0)
    taken = 0
    while queue:
        node = queue.popleft()
        taken += 1
        for nxt in graph[node]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                queue.append(nxt)
    return taken == num_courses


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    prerequisites = [[int(data[2 + 2 * i]), int(data[3 + 2 * i])] for i in range(m)]
    print("true" if can_finish(n, prerequisites) else "false")


if __name__ == "__main__":
    main()
