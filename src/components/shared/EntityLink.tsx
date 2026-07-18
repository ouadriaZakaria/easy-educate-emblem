import { Link } from "@/lib/wouter-compat";
import { cn } from "@/lib/utils";

interface EntityLinkProps {
  type: 'student' | 'teacher' | 'class' | 'classroom';
  id: string;
  name: string;
  className?: string;
}

export function EntityLink({ type, id, name, className }: EntityLinkProps) {
  const getHref = () => {
    switch (type) {
      case 'student': return `/students/${id}`;
      case 'teacher': return `/teachers/${id}`;
      case 'class': return `/classes/${id}`;
      case 'classroom': return `/classrooms`;
      default: return '#';
    }
  };

  return (
    <Link href={getHref()} className={cn("font-medium text-blue-600 hover:text-blue-800 hover:underline transition-colors", className)}>
      {name}
    </Link>
  );
}