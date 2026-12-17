import LogCard from './LogCard';

export default function LogList({ logs }) {
  return (
    <div className="log-list">
      {logs.map((log, index) => (
        <LogCard key={log.id} log={log} index={index} />
      ))}
    </div>
  );
}
