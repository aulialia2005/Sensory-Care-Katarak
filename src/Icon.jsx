import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faHouse, faBookOpen, faTableCellsLarge, faClockRotateLeft, faEye, faSliders, faGamepad,
  faTriangleExclamation, faMagnifyingGlass, faShieldHeart, faLayerGroup, faClipboardList,
  faHeartPulse, faWandMagicSparkles, faChevronLeft, faXmark, faVolumeHigh, faShapes, faImage,
  faMusic, faPalette, faDrum, faTrophy, faTrashCan, faCheck, faCircleInfo, faClone, faHeart,
  faAppleWhole, faCarrot, faCat, faCarSide, faSun, faFish, faTree, faStar, faLightbulb, faEarListen, faFaceSmile, faHandPointer, faChevronRight,
} from '@fortawesome/free-solid-svg-icons'

const icons = {
  home: faHouse, book: faBookOpen, grid: faTableCellsLarge, clock: faClockRotateLeft, eye: faEye,
  sliders: faSliders, gamepad: faGamepad, alert: faTriangleExclamation, search: faMagnifyingGlass,
  shield: faShieldHeart, layers: faLayerGroup, clipboard: faClipboardList, heart: faHeartPulse,
  sparkle: faWandMagicSparkles, back: faChevronLeft, close: faXmark, volume: faVolumeHigh,
  shapes: faShapes, image: faImage, music: faMusic, palette: faPalette, drum: faDrum,
  trophy: faTrophy, trash: faTrashCan, check: faCheck, info: faCircleInfo, match: faClone, love: faHeart,
  apple: faAppleWhole, carrot: faCarrot, cat: faCat, car: faCarSide, sun: faSun, fish: faFish, tree: faTree,
  star: faStar, bulb: faLightbulb, ear: faEarListen, smile: faFaceSmile, tap: faHandPointer, next: faChevronRight,
}

export default function Icon({ name, size = 24, color }) {
  return <FontAwesomeIcon icon={icons[name]} style={{ fontSize: size, color }} aria-hidden="true" />
}
