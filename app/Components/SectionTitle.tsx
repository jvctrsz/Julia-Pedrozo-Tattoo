interface SectionTitleProps {
  id?: string;
  title: string;
  subTitle: string;
}

const SectionTitle = ({ id, subTitle, title }: SectionTitleProps) => {
  return (
    <h2
      id={id}
      className="text-4xl lg:text-5xl mb-8 text-black/50"
      style={{ fontFamily: "'Didot', serif" }}
    >
      <span className="text-3xl">{title}</span>
      <br />
      <span className="text-black/60">{subTitle}</span>
    </h2>
  );
};

export default SectionTitle;
