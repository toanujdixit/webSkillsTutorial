interface LearningVizProps {
  type_id: "LOOP_BREAK_CONTROL_FLOW";
  initial_values: {
    loop_kind: "while";
    loop_limit: number;
    break_value: number;
  };
}

export default function LearningViz({
  type_id,
  initial_values,
}: LearningVizProps) {
  if (type_id !== "LOOP_BREAK_CONTROL_FLOW") {
    throw new Error(`Unsupported learning visualization: ${type_id}`);
  }

  const { loop_limit: loopLimit, break_value: breakValue } = initial_values;
  const lastIteration =
    breakValue > 0 && breakValue <= loopLimit ? breakValue : loopLimit;
  const iterations = Array.from(
    { length: Math.max(0, lastIteration) },
    (_, index) => index + 1,
  );

  return (
    <figure className="learning-viz">
      <figcaption className="learning-viz-heading">
        <strong>While loop: break control flow</strong>
        <span>Breaks when count reaches {breakValue}</span>
      </figcaption>
      {iterations.length > 0 ? (
        <ol className="learning-viz-iterations">
          {iterations.map((count) => {
            const breaks = count === breakValue;
            return (
              <li key={count}>
                <strong>Iteration {count}</strong>
                <code>print({count})</code>
                <span>count == {breakValue}: {breaks ? "True" : "False"}</span>
                {breaks && <b>break — loop stops</b>}
              </li>
            );
          })}
        </ol>
      ) : (
        <p className="learning-viz-empty">
          The loop condition is false before the first iteration.
        </p>
      )}
      <p className="learning-viz-summary">
        Printed values: {iterations.join(", ") || "none"}
      </p>
    </figure>
  );
}
