import './Badge.css';

function Badge({ text, color = 'blue' }) {
return <span className={`badge badge-${color}`}>{text}</span>;
}

export default Badge;