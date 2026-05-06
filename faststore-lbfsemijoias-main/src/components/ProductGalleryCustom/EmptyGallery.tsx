import {
  LinkButton as UILinkButton,
  EmptyState as UIEmptyState,
} from "@faststore/ui";

export interface EmptyGalleryProps {
  firstButton?: {
    label: string;
    url: string;
    icon: string;
  };
  term?: string;
}

function EmptyGallery({
  firstButton,
  term,
}: EmptyGalleryProps & { term: string }) {
  return (
    <>
      <UIEmptyState variant="rounded">
        <h2 data-fs-empty-title>
          Sua busca por <strong data-fs-empty-strong>"{term}"</strong> não
          retornou resultados.
        </h2>
        <p data-fs-empty-text> - Verifique os termos utilizados.</p>
        <p data-fs-empty-text> - Tente usar apenas uma palavra.</p>
        <p data-fs-empty-text> - Use termos genéricos em sua pesquisa.</p>
        <p data-fs-empty-text>
          {" "}
          - Procure usar sinônimos para o termo desejado.
        </p>

        <UILinkButton href={firstButton?.url ?? "/"} variant="secondary">
          {firstButton?.label ?? "VOLTAR A PÁGINA PRINCIPAL"}
        </UILinkButton>
      </UIEmptyState>
    </>
  );
}

export default EmptyGallery;
