import type { PartnershipCallProps } from "../PartnershipCall/PartnershipCall";
import { PartnershipCallContactProps } from "../PartnershipCallContact/PartnershipCallContact";

export interface TextPartnerProps {
  contentText?: string | undefined;
  background?: string;
  partnershipProps?: PartnershipCallProps;
  partnershipContactProps?: PartnershipCallContactProps;
}
