export default function FilterButtons({ filter, setFilter }) {
  const getBtnClass = (type) =>
    `btn ${filter === type ? "btn-primary" : "btn-outline-primary"} mx-1`;

  return (
    <div className="text-center my-3">
      <button className={getBtnClass("all")} onClick={() => setFilter("all")}>
        All
      </button>
      <button className={getBtnClass("pending")} onClick={() => setFilter("pending")}>
        Pending
      </button>
      <button className={getBtnClass("completed")} onClick={() => setFilter("completed")}>
        Completed
      </button>
    </div>
  );
}
