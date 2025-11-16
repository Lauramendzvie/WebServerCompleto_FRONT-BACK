import './botaolapis.css';
import Lapis from '../assets/lapis.png';

export default function BotaoLapis(){
    return(
        <button className='botaoLapis'>
            <figure className='lapis'>
                <img src={Lapis} alt="lapis de escrever" />
            </figure>
        </button>
    );
}