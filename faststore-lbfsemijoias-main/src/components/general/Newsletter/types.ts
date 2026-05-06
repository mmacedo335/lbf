export interface NewsletterStatusProps {
  status: null | "error" | "success" | "in use";
}

export interface NewsletterProps {
  title: string;
  description: string;
  successMessage: string;
  alreadySubscribedMessage: string;
  errorMessage: string;
  invalidEmailMessage: string;
  titleColor?: string;
  descriptionColor?: string;
  backgroundColor?: string;
  inputColor?: string;
  sendColor?: string;
  placeholderText?: string;
  placeholderNameText?: string;
}
