import { Container } from "../Componentes/Container"
import styles from './styles.module.css'
import { BotaoPadrao } from '../Componentes/Botao'
import { DefaultInputs } from '../Componentes/Inputs'
import { Cartao } from "../Componentes/Cartao"
import { useState, useEffect } from "react"

interface dadosCurso {
    nomeCurso: string;
    Periodo: string;
}

interface MainFormsProps {
    aoAdicionar: (curso: any) => void;
    aoAtualizar: (curso: any) => void;
    cursoEmEdicao: any | null;
}



export function MainForms({ aoAdicionar, aoAtualizar, cursoEmEdicao }: MainFormsProps) {

    const [dadosCurso, setdadosCurso] = useState<dadosCurso>({ nomeCurso: '', Periodo: '' })


    useEffect(() => {
        if (cursoEmEdicao) {
            setdadosCurso({
                nomeCurso: cursoEmEdicao.nome,
                Periodo: cursoEmEdicao.Periodo
            });
        } else {
            setdadosCurso({
                nomeCurso: '',
                Periodo: ''
            });
        }

    }, [cursoEmEdicao]);

    const LidarMudanca = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setdadosCurso({
            ...dadosCurso,
            [e.target.name]: e.target.value
        });
    };

    const cadastrarCurso = (e: any) => {
        e.preventDefault();
        if (cursoEmEdicao) {
            const cursoAtualizado = {
                id: cursoEmEdicao.id,
                nome: dadosCurso.nomeCurso,
                periodo: dadosCurso.Periodo
            };
            console.log("Alteração feita com sucesso",
                JSON.stringify(cursoAtualizado, null, 20));
            aoAtualizar(cursoAtualizado);
        } else {
            const cursoNovo = {
                id: "",
                nome: dadosCurso.nomeCurso,
                periodo: dadosCurso.Periodo
            };
            console.log("Inclusão feita com sucesso",
                JSON.stringify(cursoNovo));
            aoAdicionar(cursoNovo);
        }
        setdadosCurso({ nomeCurso: "", Periodo: "" })
    }

    return (
        <>
            <Container>
                <Cartao Titulo={'Curso'} Subtitulo={'Edição'}>

                    <section className={styles.formularioContainer}>

                        <h2 className={styles.titulo}>curso em edição</h2>

                        <form onSubmit={cadastrarCurso}>
                            
                            <div className={styles.pularLinha}>

                                <label htmlFor="nomeCurso" className={styles.label}>
                                    Nome do curso
                                </label>

                                <DefaultInputs
                                    type='text'
                                    id='nomecurso'
                                    name="nomecurso"
                                    placeholder="EX: Ds"
                                    value={dadosCurso.nomeCurso}
                                    onChange={LidarMudanca}
                                    required />

                                <div className={styles.pularLinha}></div>

                                <label htmlFor="Periodo" className={styles.label}>
                                    Periodo
                                </label>

                                <select className={styles.estiloSelect}
                                    name="Periodo"
                                    id="Periodo"
                                    value={dadosCurso.Periodo}
                                    onChange={LidarMudanca}
                                    required
                                >
                                    <option value="">Selecione um periodo</option>
                                    <option value="">Vasco</option>
                                    <option value="">Matutino</option>
                                    <option value="">Noturno</option>
                                    <option value="">Integral</option>
                                    <option value="">Diurno</option>

                                </select>
                            </div>
                            <BotaoPadrao className={styles.alinharBotao} type="submit">
                                {cursoEmEdicao?'Salvar alteração':'Inserir'}
                            </BotaoPadrao>
                        </form>
                    </section>
                </Cartao>
            </Container>
        </>
    )
}