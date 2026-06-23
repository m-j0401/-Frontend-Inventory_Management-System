const ConfirmModal = ({
  open,
  title,
  onConfirm,
  onClose
}) => {

  if (!open) return null;

  return (
    <div
      className="
      fixed inset-0
      bg-black/50
      flex items-center
      justify-center"
    >

      <div
        className="
        bg-white
        p-6
        rounded
        w-96"
      >

        <h3
          className="
          text-lg
          font-bold"
        >
          {title}
        </h3>

        <div
          className="
          flex
          justify-end
          gap-3
          mt-4"
        >

          <button
            onClick={onClose}
            className="
            px-4 py-2
            bg-gray-300
            rounded"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="
            px-4 py-2
            bg-red-500
            text-white
            rounded"
          >
            Delete
          </button>

        </div>

      </div>

    </div>
  );
};

export default ConfirmModal;