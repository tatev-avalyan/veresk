type Title = string | null;
type Text = string | null;

export interface IAccordionItem {
  title: Title;
  text: Text;
}

export interface IAccordion {
  items: IAccordionItem[];
}