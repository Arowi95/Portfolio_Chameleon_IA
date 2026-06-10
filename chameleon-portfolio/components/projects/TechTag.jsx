import { getTechTagClass } from "@/lib/utils";

export default function TechTag({ name }) {
    const colorClass = getTechTagClass(name);

    return (
        <span className={`tech-tag ${colorClass}`}>
            <span className="tag-dot" aria-hidden="true" />
            {name}
        </span>
    );
}