import style from './Display.module.css'

function Display({ calValue }) {
    return (
        <input className={style.display} type="text" value={calValue} readOnly />
    )
}

export default Display;