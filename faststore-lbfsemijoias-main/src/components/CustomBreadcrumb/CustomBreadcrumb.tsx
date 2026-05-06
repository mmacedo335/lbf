import Link from "next/link";
import { Breadcrumb } from "@faststore/ui";
import type { BreadcrumbProps } from "@faststore/ui";

import styles from "./CustomBreadcrumb.module.scss";
import {
  isPDP,
  PDPContext,
  PLPContext,
  SearchPageContext,
  usePage,
} from "@faststore/core";

type CustomBreadcrumbProps = BreadcrumbProps & {
  showHomeLink?: boolean;
};

const HomeLink = () => {
  return <Link href="/">Home</Link>;
};

const CustomBreadcrumb = ({
  showHomeLink = true,
  ...props
}: CustomBreadcrumbProps) => {
  const context = usePage<SearchPageContext | PLPContext | PDPContext>();

  if (props && isPDP(context)) {
    const { breadcrumbList } = props;
    const categorySize =
      breadcrumbList[breadcrumbList.length - 1].item.split("/").length;

    const newBreadCrumb = breadcrumbList.slice(-categorySize);

    props.breadcrumbList = newBreadCrumb;
  }

  return (
    <div
      className={`${styles.customBreadcrumbWrapper} container ${
        isPDP(context) && styles.termsOnPDP
      }`}
    >
      <Breadcrumb
        {...props}
        homeLink={showHomeLink ? <HomeLink /> : undefined}
        divider={<span className={styles.divider}>{">"}</span>}
      />
    </div>
  );
};

export default CustomBreadcrumb;
