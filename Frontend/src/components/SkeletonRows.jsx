function SkeletonRows({ rows = 6, cols = 4 }) {
  return Array.from({ length: rows }, (_, r) => (
    <tr key={r}>
      {Array.from({ length: cols }, (_, c) => (
        <td key={c}><div className={`skeleton h-4 ${c === 1 ? 'w-48' : 'w-16'}`} /></td>
      ))}
    </tr>
  ));
}

export default SkeletonRows;
