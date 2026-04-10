import * as React from "react";
import styles from "./HelloWorld.module.scss";
import type { IHelloWorldProps } from "./IHelloWorldProps";
import { IHelloWorldState } from "./IHelloWorldState";

export default class HelloWorld extends React.Component<
  IHelloWorldProps,
  IHelloWorldState
> {
  constructor(props: IHelloWorldProps) {
    super(props);
    this.state = {
      loading: true,
      mensaje: "",
    };
  }
  public async componentDidMount(): Promise<void> {
    const mensaje = await this.getData();
    this.setState({
      mensaje,
      loading: false,
    });
  }

  private getData(): Promise<string> {
    return new Promise<string>((resolve) => {
      setTimeout(() => {
        resolve("Mensaje cargado");
      }, 1000);
    });
  }
  public render(): React.ReactElement<IHelloWorldProps> {
    const { hasTeamsContext } = this.props;

    return (
      <section
        className={`${styles.helloWorld} ${hasTeamsContext ? styles.teams : ""}`}
      >
        {this.state.loading ? <p>Cargando...</p> : <p>{this.state.mensaje}</p>}
      </section>
    );
  }
}
