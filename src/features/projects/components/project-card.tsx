import Image from "next/image";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { VscTerminalBash } from "react-icons/vsc";

interface ProjectCardProps {
  title: string;
  description: string;
  url: string;
  urlRepository: string;
  languages: string[];
  imageUrl?: string | null;
  index: number;
}

const CODE_SNIPPETS = [
  `GET /api/v1/projects HTTP/1.1
Host: api.harisoncleyton.tech
Authorization: Bearer ****

{
  "data": [
    {
      "id": "obj_01",
      "status": "production",
      "latency": "24ms"
    }
  ]
}`,
  `func handleRequest(w http.ResponseWriter, r *http.Request) {
  ctx := r.Context()
  result, err := db.Projects.Find(ctx, bson.M{"status": "active"})
  if err != nil {
    log.Fatal(err)
  }
  json.NewEncoder(w).Encode(result)
}`,
  `class ProjectService {
  @Cacheable("projects")
  async findAll(): Promise<Project[]> {
    return this.prisma.project.findMany({
      orderBy: { order: "asc" },
    });
  }
}`,
] as const;

export function ProjectCard({
  title,
  description,
  url,
  urlRepository,
  languages = [],
  imageUrl,
  index,
}: ProjectCardProps) {
  const isEven = index % 2 === 0;
  const slug = title.toLowerCase().replace(/\s+/g, "-");
  const snippet = CODE_SNIPPETS[index % CODE_SNIPPETS.length];

  return (
    <article className="group w-full rounded-lg overflow-hidden bg-[#0f0f1a] border border-[#1d1d2e] hover:border-[#7c3aed]/50 transition-colors">
      <div className="flex flex-col lg:flex-row lg:min-h-[300px]">
        <div
          className={`relative w-full lg:w-1/2 h-60 lg:h-auto bg-[#08080e] border-b lg:border-b-0 border-[#1d1d2e] ${
            isEven ? "lg:order-1 lg:border-r" : "lg:order-2 lg:border-l"
          }`}
        >
          <div className="flex items-center gap-1.5 px-4 py-2.5 bg-[#0b0b14] border-b border-[#1d1d2e]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]/90" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]/90" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]/90" />
            <span className="ml-2 text-[11px] text-[#5c5c76] font-mono truncate">
              {imageUrl ? "preview" : "terminal"} — {slug}
            </span>
          </div>

          {imageUrl ? (
            <div className="relative w-full h-[calc(100%-37px)] bg-[#08080e]">
              <Image
                src={imageUrl}
                alt={title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          ) : (
            <div className="p-5 font-mono text-[11px] leading-relaxed overflow-hidden h-[calc(100%-37px)]">
              <pre className="text-[#22c55e] whitespace-pre-wrap m-0">
                <span className="text-[#5c5c76]">$ </span>
                <span className="text-[#ececf2]">cat ./arch/{slug}.api</span>
                {"\n\n"}
                <code>{snippet}</code>
                {"\n\n"}
                <span className="text-[#22c55e]">✓ 200 OK</span>
              </pre>
            </div>
          )}
        </div>

        <div
          className={`w-full lg:w-1/2 p-7 flex flex-col justify-between bg-[#0f0f1a] ${
            isEven ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <div>
            <div className="flex items-center gap-2 mb-3">
              <VscTerminalBash className="text-[#7c3aed] text-sm" />
              <span className="font-mono text-xs text-[#5c5c76]">
                ./projeto_{String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <h3 className="font-sans text-xl lg:text-2xl font-bold text-[#ececf2] tracking-tight">
              {title}
            </h3>

            <p className="font-sans text-sm text-[#9898b0] leading-relaxed mt-3">
              {description}
            </p>

            <div className="flex flex-wrap gap-1.5 mt-5">
              {languages.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[11px] px-2.5 py-1 rounded bg-[#161625] text-[#c4b5fd] border border-[#2c2c42]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 mt-6 pt-5 border-t border-[#1d1d2e]">
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-xs font-medium px-4 py-2 rounded-md bg-[#7c3aed] text-[#ececf2] hover:bg-[#6d28d9] active:scale-[0.98] transition-all inline-flex items-center gap-2"
            >
              <FaExternalLinkAlt className="text-[10px]" />
              Ver projeto
            </a>
            <a
              href={urlRepository}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-xs font-medium px-4 py-2 rounded-md border border-[#2c2c42] text-[#9898b0] hover:text-[#ececf2] hover:border-[#7c3aed]/50 active:scale-[0.98] transition-all inline-flex items-center gap-2"
            >
              <FaGithub className="text-sm" />
              Código
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
