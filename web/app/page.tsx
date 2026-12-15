import Section from "@/components/sections/section/Section";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      <Section bottom="left" top="left">
        <div className="flex items-center gap-8">
          <div className="w-1/2">
            <Image className="rounded-xl" src="/sample.jpeg" alt="Description" width={400} height={300} />
          </div>
          <div className="flex flex-col">
            <h2 className="text-4xl font-bold">Section Title</h2>
            <p>This is the content of the section.</p>
          </div>
        </div>
      </Section>
    </main>
  );
}
