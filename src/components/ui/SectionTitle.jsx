const SectionTitle = ({ title, subtitle }) => {
  return (
    <div className="mb-8 text-center sm:mb-10 lg:mb-12" data-aos="fade-down">
      <h2 className="mb-3 text-2xl font-bold text-white sm:text-3xl lg:text-4xl">{title}</h2>
      {subtitle && <p className="mx-auto max-w-xl px-2 text-sm text-slate-400 sm:text-base">{subtitle}</p>}
      <div className="mt-4 flex justify-center">
        <span className="block h-1 w-16 rounded-full bg-blue-500" />
      </div>
    </div>
  );
};

export default SectionTitle;
