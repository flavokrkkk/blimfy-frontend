export const FormFooter = ({ fileUrl }: { fileUrl?: string }) => (
  <div className="flex justify-between items-center px-1">
    <span className="text-[10px] text-zinc-400">
      Нажмите Esc для отмены, Enter для сохранения
    </span>
    {fileUrl && (
      <button
        type="button"
        className="text-[10px] text-indigo-400 hover:text-indigo-300"
      >
        Заменить фото
      </button>
    )}
  </div>
);
