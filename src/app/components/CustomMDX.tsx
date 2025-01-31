import React, { FC } from "react";
import { MDXRemote, MDXRemoteProps } from "next-mdx-remote/rsc";
import Link from "next/link";
import Image, { ImageProps } from "next/image";
import { highlight } from "sugar-high";

const CustomMDX: FC<MDXRemoteProps> = (props) => {
  const Table = ({
    data,
  }: {
    data: { headers: string[]; rows: string[][] };
  }) => {
    const headers = data.headers.map((header, index: number) => (
      <th key={index}>{header}</th>
    ));
    const rows = data.rows.map((row: string[], index: number) => (
      <tr key={index}>
        {row.map((cell, cellIndex: number) => (
          <td key={cellIndex}>{cell}</td>
        ))}
      </tr>
    ));

    return (
      <table>
        <thead>
          <tr>{headers}</tr>
        </thead>
        <tbody>{rows}</tbody>
      </table>
    );
  };

  const CustomLink = (props: { href: string; [x: string]: any }) => {
    const href = props.href;

    if (href.startsWith("/")) {
      return <Link {...props}>{props.children}</Link>;
    }

    if (href.startsWith("#")) {
      return <a {...props} />;
    }

    return <a target="_blank" rel="noopener noreferrer" {...props} />;
  };

  const RoundedImage = (props: ImageProps) => {
    return <Image className="rounded-lg" {...props} />;
  };

  const Code = ({
    children,
    ...props
  }: React.BaseHTMLAttributes<HTMLDivElement>) => {
    const codeHTML = highlight(children ? children.toString() : "");
    return <code dangerouslySetInnerHTML={{ __html: codeHTML }} {...props} />;
  };

  const slugify = (str: string) => {
    return str
      .toString()
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/&/g, "-and-")
      .replace(/[^\w\-]+/g, "")
      .replace(/\-\-+/g, "-");
  };

  const createHeading = (level: number) => {
    const Heading = ({ children }: { children: string }) => {
      const slug = slugify(children);
      return React.createElement(
        `h${level}`,
        { id: slug },
        [
          React.createElement("a", {
            href: `#${slug}`,
            key: `link-${slug}`,
            className: "anchor",
          }),
        ],
        children,
      );
    };

    Heading.displayName = `Heading${level}`;

    return Heading;
  };

  const components = {
    h1: createHeading(1),
    h2: createHeading(2),
    h3: createHeading(3),
    h4: createHeading(4),
    h5: createHeading(5),
    h6: createHeading(6),
    Image: RoundedImage,
    a: CustomLink,
    code: Code,
    Table,
  };

  return (
    <MDXRemote
      {...props}
      components={{ ...components, ...(props.components || {}) }}
    />
  );
};

export default CustomMDX;
