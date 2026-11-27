export function html(strings, ...values) {
  return strings.reduce((result, str, index) => {
    const value = values[index];

    return (
      result + str + (Array.isArray(value) ? value.join("") : (value ?? ""))
    );
  }, "");
}

export const css = String.raw;
