import React, { useState } from "react";
import { ProductCardsData } from "./productData";
import "../ProductPage/ProductsPage.css";

export const Product = () => {
	const [product] = useState(ProductCardsData);
	return (
		<>
			{product.map((value: any, index: number) => {
				const { id, image, cardType, designerName } = value;
				// console.log(value);
				return (
					<>
						<div key={id} className='pb-5 ' data-aos='slide-right'>
							<div className='card-dimensions'>
								<img alt={cardType} src={image} />
							</div>
							<div className='pt-1'>
								<p>{cardType}</p>
								<p>{designerName}</p>
							</div>
						</div>
					</>
				);
			})}
		</>
	);
};

export const BestProducts = () => {
	const [product] = useState(ProductCardsData);
	return (
		<>
			{product.map((value: any, index: number) => {
				const { id, image, cardType, designerName } = value;
				if (index < 6) {
					return (
						<>
							<div key={id} className='pb-5 ' data-aos='slide-right'>
								<div className='card-dimensions'>
									<img alt={cardType} src={image} />
								</div>
								<div className='pt-1'>
									<p>{cardType}</p>
									<p>{designerName}</p>
								</div>
							</div>
						</>
					);
				}
				return null;
			})}
		</>
	);
};
