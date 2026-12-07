function addTogether(...args) {
  if (!args.every((item) => typeof item === "number")) {
    return undefined;
  }

  if (args.length === 2) {
    return args[0] + args[1];
  }

  if (args.length === 1) {
    return (b) => {
      if (typeof b !== "number") {
        return undefined;
      } else {
        return args[0] + b;
      }
    };
  }
}
