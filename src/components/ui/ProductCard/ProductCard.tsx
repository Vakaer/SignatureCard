import React from "react";
import "../../OurProducts/Products.css";
import Metal from "../../../assets/cards/CardMaterials/material_metal.svg";
import Premium from "../../../assets/cards/CardMaterials/material_premium.svg";
import Diamond from "../../../assets/cards/CardMaterials/material_diamond.svg";
import colorHalfYellow from "../../../assets/CardColors/color-half-yellow.svg";
import colorHalfBlue from "../../../assets/CardColors/color-half-blue.svg";
import colorPink from "../../../assets/CardColors/color-pink.svg";
import colorYellow from "../../../assets/CardColors/color-yellow.svg";
import colorCustom from "../../../assets/CardColors/color-custom.svg";
import iconCall from "../../../assets/icons/ic-white-call.svg";
import iconAdd from "../../../assets/icons/ic-white-add.svg";
import iconLocation from "../../../assets/icons/ic-white-location.svg";

interface ProductCardProps {
	className: string | undefined;
	cardNameFirst: string;
	cardNameLast: string;
	cardImage: string | undefined;
	onClick?: () => void;
}

type GradientProps = {
	background_gradient: string | undefined;
};

export const ProductCard = (
	{ className, cardNameFirst, cardNameLast, cardImage, onClick }: ProductCardProps,
	{ background_gradient }: GradientProps
) => {
	return (
		<>
			<div className='credit-card m-auto credit-card-inner ' data-aos="zoom-in-left" data-aos-duration="500" onClick={onClick}>
				<div className={className}>
					<img alt="Card" src={cardImage} style={{ width: "100%", height: "100%" }} />
				</div>
				<div className='card-title-wrapper'>
					<h6 className='text-center m-0 card-title' style={{ letterSpacing: "2px" }}>
						{cardNameFirst}
					</h6>
					<h6 className='text-center card-title'>{cardNameLast}</h6>
				</div>
				<div className='d-flex flex-row card-material-wrapper p-lg-3 gap-4 justify-content-center'>
					<div className='d-flex material  flex-column'>
						<span className='material-name'>METAL</span>
						<img alt="Metal" src={Metal} />
					</div>
					<div className='d-flex material flex-column '>
						<span className='material-name'>PREMIUM</span>
						<img alt="Premium" src={Premium} />
					</div>
					<div className='d-flex material flex-column'>
						<span className='material-name'>DIAMOND</span>
						<img alt="Diamond" src={Diamond} />
					</div>
				</div>
				<div className='colors d-flex justify-content-center gap-2 mt-5 mb-3 align-items-center flex-column'>
					<span className='material-name'>COLORS</span>
					<div className='d-flex justify-content-around gap-2'>
						<img alt="Half blue" src={colorHalfBlue} className='color' />
						<img alt="Half yellow" src={colorHalfYellow} className='color' />
						<img alt="Pink" src={colorPink} className='color' />
						<img alt="Yellow" src={colorYellow} className='color' />
						<img alt="Custom color" src={colorCustom} className='color' />
					</div>
				</div>
				<div className='d-flex justify-content-center mb-2 gap-3'>
					<img alt="Call" src={iconCall} className='action-icons' />
					<img alt="Location" src={iconLocation} className='action-icons' />
					<img alt="Add" src={iconAdd} className='action-icons' />
				</div>
			</div>
		</>
	);
};
