import style from "./Drawer.module.scss";

const Drawer = ({
  children = "Exemplo de gaveta",
  title = "Drawer Exemple",
  open,
}: Readonly<{
  children: React.ReactNode;
  title: string;
  open: boolean;
}>) => {
  return (
    <details
      className={`${style.drawer} ${open && style.drawerOpened}`}
      open={open}
    >
      <summary data-fs-drawer-title>{title}</summary>
      <div data-fs-drawer-content>{children}</div>
    </details>
  );
};

Drawer.displayName = "Drawer";
export default Drawer;
