from config.celery import app
from problem_generator.generator import Generator
import random
from util.result_sender import __send_to_server
import json

@app.task(bind=True)
def generate_ai_algorithm_problem(self):
    print(generate_ai_algorithm_problem.name)
    generator = Generator()
    result = generator.generate(self.request.id, random.randint(1, 20))
    # data = r"""
    # {
    #     "taskId": "59e4bf57-5861-4da4-bf6b-4c8805aece93",
    #     "title": "투표용지 최저 비용 경로",
    #     "content": "선거관리위원회는 투표용지를 N×M 크기의 격자 형태로 배치한다. 격자의 각 칸 (i, j)에는 그 칸을 통과하는 데 필요한 인쇄 비용 a[i][j]가 적힌다. 비용이 -1인 경우 해당 칸은 인쇄 결함이 있어 사용할 수 없는 장애물이다. \n투표용지는 (1,1) 위치에서 시작해 오른쪽이나 아래쪽으로만 이동하면서 (N,M) 위치에 도달해야 한다. 이동 중에 통과한 모든 정상 칸의 비용을 합한 값이 최소가 되도록 하는 경로의 비용을 구하라. 시작 칸과 도착 칸은 언제나 사용할 수 있다. \n가능한 경로가 존재하지 않을 경우 -1을 출력한다.",
    #     "inputDescription": "첫 번째 줄에 행의 개수 N과 열의 개수 M이 공백으로 구분되어 주어진다. (1 ≤ N ≤ 1,000, 1 ≤ M ≤ 1,000) \n두 번째 줄부터 N개의 줄에 걸쳐 각 줄에 M개의 정수가 공백으로 구분되어 주어진다. 이는 a[i][j]의 값이며 -1,000 ≤ a[i][j] ≤ 1,000이다. a[i][j] = -1이면 해당 칸은 장애물이다. 시작 칸 (1,1)과 도착 칸 (N,M)은 -1이 아니다.",
    #     "outputDescription": "가능한 경로가 존재하면 그 경로의 최소 비용을 출력한다. 경로가 존재하지 않으면 -1을 출력한다.",
    #     "inputEx": "2 2\n1 2\n3 4\n",
    #     "outputEx": "7\n",
    #     "limits": {
    #         "memory": 256,
    #         "time": 2.0,
    #         "etcLimit": ""
    #     },
    #     "gradingDataPath": "C:\\Users\\ytk03\\Documents\\01_programming\\projects\\YTK-Online-Judge\\problem_generator\\problem_generator\\grading_data_generator\\problem_archive\\bf73c7d5-a47e-417c-bc6a-1c3048c62e36\\bf73c7d5-a47e-417c-bc6a-1c3048c62e36.zip",
    #     "difficulty": 10,
    #     "tags": [
    #         "Grid DP"
    #     ],
    #     "problemDesign": {
    #         "coreIdea": "N×M 크기의 정수 격자가 주어진다. 격자의 각 칸 (i, j)에는 비용 a[i][j]가 적혀 있으며, a[i][j] = -1 인 경우 해당 칸은 통과할 수 없는 장애물이다. (1,1)에서 시작해 오른쪽이나 아래쪽으로만 이동하여 (N,M)에 도달하는 경로 중, 통과 가능한 모든 칸의 비용 합이 최소가 되도록 하는 값을 출력한다. 최소 비용이 존재하지 않으면 -1을 출력한다. 오른쪽·아래쪽 이동만 허용된다는 점을 이용해 행과 열을 순차적으로 처리하면서 dp[i][j] = a[i][j] + min(dp[i-1][j], dp[i][j-1]) (장애물인 경우 INF) 로 최소 비용을 누적한다. 최종 답은 dp[N][M] 이다.",
    #         "constraints": "{\"N\": \"1 ≤ N ≤ 1,000 (행의 개수, 정수)\", \"M\": \"1 ≤ M ≤ 1,000 (열의 개수, 정수)\", \"a\": \"-1,000 ≤ a[i][j] ≤ 1,000 (각 칸의 비용, 정수, -1은 장애물)\", \"conditions\": [\"시작 칸 (1,1)과 도착 칸 (N,M)은 장애물이 아니다.\", \"경로가 존재하지 않을 경우 -1을 출력한다.\"], \"time_complexity\": \"O(N·M)\", \"space_complexity\": \"O(N·M)\"}"
    #     },
    #     "solutionCode": "import sys\n\ndef solve():\n    data = sys.stdin.buffer.read().split()\n    if not data:\n        return\n    it = iter(data)\n    N = int(next(it))\n    M = int(next(it))\n    INF = 10**15\n    # Use 1D dp for memory efficiency\n    dp = [INF] * M\n    for i in range(N):\n        for j in range(M):\n            val = int(next(it))\n            if val == -1:\n                # obstacle\n                dp[j] = INF\n                continue\n            if i == 0 and j == 0:\n                dp[j] = val\n            else:\n                top = dp[j] if i > 0 else INF\n                left = dp[j-1] if j > 0 else INF\n                best = top if top < left else left\n                dp[j] = val + best if best < INF else INF\n    ans = dp[M-1]\n    if ans >= INF:\n        print(-1)\n    else:\n        print(ans)\n\nif __name__ == \"__main__\":\n    solve()\n"
    # }
    # """
    # req = json.loads(data)
    con = result.get("problemDesign").get("constraints")
    result.get("problemDesign")["constraints"] = json.dumps(con, ensure_ascii=False)
    __send_to_server(json.dumps(result))
