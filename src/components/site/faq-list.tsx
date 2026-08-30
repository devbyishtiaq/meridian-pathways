import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FaqList({
  items,
}: {
  items: readonly { readonly q: string; readonly a: string }[];
}) {
  return (
    <Accordion className="divide-y divide-border border-y border-border">
      {items.map((item) => (
        <AccordionItem key={item.q} value={item.q} className="border-none">
          <AccordionTrigger className="py-5 text-left text-[16px] font-medium tracking-tight hover:no-underline">
            {item.q}
          </AccordionTrigger>
          <AccordionContent className="pb-5">
            <p className="max-w-[68ch] text-[15px] leading-[1.7] text-muted-foreground">
              {item.a}
            </p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
