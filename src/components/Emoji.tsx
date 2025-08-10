import { Image, type ImageProps } from "@chakra-ui/react";
import BullEye from "../assets/bulls-eye.webp";
import Meh from "../assets/meh.webp";
import ThumbUp from "../assets/thumbs-up.webp";

interface Props {
  rating: number;
}

const emojiMap: { [key: number]: ImageProps } = {
  3: { src: Meh, alt: "meh", boxSize: "25px" },
  4: { src: BullEye, alt: "exceptional", boxSize: "35px" },
  5: { src: ThumbUp, alt: "recommend", boxSize: "25px" },
};

const Emoji = ({ rating }: Props) => {
  return <Image {...emojiMap[rating]} marginTop={1} />;
};

export default Emoji;
