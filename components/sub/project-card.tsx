import Image from "next/image";
import Link from "next/link";

type ProjectCardProps = {
  src: string;
  title: string;
  description: string;
  link: string;
  sourceCode: string;
};

export const ProjectCard = ({
  src,
  title,
  description,
  link,
  sourceCode,
}: ProjectCardProps) => {
  return (
    <div className="relative overflow-hidden rounded-lg shadow-lg border border-[#2A0E61] bg-[#0300145e] flex flex-col h-full">
      <Image
        src={src}
        alt={title}
        width={1000}
        height={1000}
        className="w-full object-contain"
      />

      <div className="relative p-4 flex flex-col flex-grow">
        <h1 className="text-2xl font-semibold text-white">{title}</h1>
        <p className="mt-2 text-gray-300 flex-grow">{description}</p>
        
        <div className="mt-4 flex flex-row gap-4">
          {link && (
            <Link
              href={link}
              target="_blank"
              rel="noreferrer noopener"
              className="flex-1 py-2 button-primary text-center text-white cursor-pointer rounded-lg text-sm"
            >
              Live Demo
            </Link>
          )}
          <Link
            href={sourceCode}
            target="_blank"
            rel="noreferrer noopener"
            className={`flex-1 py-2 border border-[#7042f88b] text-center text-white cursor-pointer rounded-lg text-sm hover:bg-[#7042f82a] transition ${!link ? 'w-full' : ''}`}
          >
            Source Code
          </Link>
        </div>
      </div>
    </div>
  );
};
