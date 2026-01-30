interface TechBadgeProps {
  tech: string;
  color: string;
  icon: string;
}

const TechBadge = ({ tech, color, icon }: TechBadgeProps) => {
  return (
    <div className={`inline-flex items-center px-4 py-2 rounded-full ${color} text-white font-medium`}>
      <span className="mr-2">{icon}</span>
      {tech}
    </div>
  );
};

export default TechBadge;