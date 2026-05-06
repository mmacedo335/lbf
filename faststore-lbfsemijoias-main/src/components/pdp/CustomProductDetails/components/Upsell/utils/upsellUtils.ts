import styles from "../Upsell.module.scss";

type Stage = "One" | "Two" | "Three" | "Four";
type ActionStatus = "Adicionar" | "Adicionado" | "Remover" | "Removido";

export interface StateType {
  stage: Stage;
  actionStatus: ActionStatus;
}

export const handleClassStage = (currentStage: StateType) => {
  switch (currentStage.stage) {
    case "One":
      return styles["stage-one"];
    case "Two":
      return styles["stage-two"];
    case "Three":
      return styles["stage-three"];
    case "Four":
      return styles["stage-four"];
    default:
      return "";
  }
};
