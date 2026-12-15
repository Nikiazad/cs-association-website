import "./EmptyState.css";

function EmptyState({
  title = "محتوایی وجود ندارد",
  description = "در حال حاضر اطلاعاتی برای نمایش وجود ندارد.",
  icon = "!"
}) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        {icon}
      </div>

      <h3>{title}</h3>

      <p>{description}</p>
    </div>
  );
}


export default EmptyState;