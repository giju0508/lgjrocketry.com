import { Link } from "react-router-dom";
import { useKorean } from "../../lib/locale";
export default function Brand() {
  const ko = useKorean();
  return (
    <Link className="brand" to="/" aria-label={ko ? "LGJ Rocketry 홈" : "LGJ Rocketry home"}>
      <img src="/brand.svg" width="39" height="38" alt="" />
      LGJ Rocketry
    </Link>
  );
}
