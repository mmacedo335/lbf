export interface CountdownContainerProps {
  text: string;
  date: string;
  idCollection: string[];
  exibirDias?: boolean;
}

export interface CountdownProps {
  targetDate?: string;
  exibirDias?: boolean;
}

export interface NumberComponentCountDown {
  number: number;
}
