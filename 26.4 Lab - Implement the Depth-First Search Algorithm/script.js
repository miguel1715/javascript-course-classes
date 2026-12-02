function dfs(graph, root) {
    const visited = new Set();
    const stack = [root];

    while (stack.length > 0) {
        let node = stack.pop();

        if (visited.has(node)) {
            continue;
        } else {
            visited.add(node);
        };

        for (let i = 0; i < graph[node].length; i++) {
            if (graph[node][i] === 1 && !visited.has(i)) {
            stack.push(i);
            };
        };
    };
    return [...visited];
}