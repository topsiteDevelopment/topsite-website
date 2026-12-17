import { Link, type LinkProps } from "@/components/ui/link/Link";
import { HeadingBody, type HeadingBodyProps } from "./HeadingBody";

export interface TextContentLink {
  label: string;
  href: string;
  variant?: LinkProps["variant"];
}

export interface TextContentProps extends Omit<HeadingBodyProps, "children"> {
  links?: TextContentLink[];
}


export function TextContent({ links, ...props }: TextContentProps) {
  const centered = (props.align ?? "left") !== "left";

  return (
    <HeadingBody {...props}>
      {links?.length ? (
        <div className={`flex flex-wrap gap-x-8 gap-y-3 ${centered ? "justify-center" : ""}`}>
          {links.map((link) => (
            <Link
              key={`${link.href}-${link.label}`}
              href={link.href}
              variant={link.variant ?? "primary"}
            >
              {link.label}
            </Link>
          ))}
        </div>
      ) : null}
    </HeadingBody>
  );
}
