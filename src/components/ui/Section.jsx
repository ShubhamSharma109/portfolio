const Section = ({ id, children, className = '' }) => {
  return (
    <section
      id={id}
      className={`overflow-hidden px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 ${className}`}
    >
      <div className="mx-auto w-full max-w-5xl">{children}</div>
    </section>
  );
};

export default Section;
