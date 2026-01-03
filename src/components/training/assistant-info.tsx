import { Badge } from "../ui/badge";
import type { Assistant } from "../../types/assistant.types";

type AssistantInfoProps = {
  assistant: Assistant;
};

export function AssistantInfo({ assistant }: AssistantInfoProps) {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900">{assistant.name}</h1>
      <div className="flex gap-2 mt-2">
        <Badge variant="secondary">{assistant.language}</Badge>
        <Badge variant="secondary">{assistant.tone}</Badge>
        {assistant.audioEnabled && (
          <Badge variant="secondary">Audio habilitado</Badge>
        )}
      </div>
    </div>
  );
}
