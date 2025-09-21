import Link from 'next/link';
import Image from 'next/image';

interface ToolCardProps {
  href: string;
  icon: string;
  title: string;
  description: string;
}

export const ToolCard = ({ href, icon, title, description }: ToolCardProps) => {
  return (
    <Link href={href} className="flex items-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 border border-gray-100">
      <Image src={icon} alt={title} width={48} height={48} className="rounded-md" />
      <div className="ml-4">
        <h3 className="font-semibold text-gray-800">{title}</h3>
        <p className="text-sm text-gray-500 mt-1">{description}</p>
      </div>
    </Link>
  );
};