import { createContext, useContext, useState } from "react";

export const currencies = {
	USD: { rate: 1, locale: "en-US" },
	EUR: { rate: 0.92, locale: "de-DE" },
	RSD: { rate: 108, locale: "rsd-RSD" },
};

export const CurrencyContext = createContext();

export const CurrencyProvider = ({ children }) => {
	const [currency, setCurrency] = useState("USD");
	const priceFormatter = (price) => {
		const result = price * currencies[currency].rate;
		return new Intl.NumberFormat(currencies[currency].locale, {
			style: "currency",
			currency: currency,
		}).format(result);
	};

	const updateCurrency = (newCurrency) => {
		setCurrency(newCurrency);
	};

	return (
		<CurrencyContext.Provider
			value={{ currency, updateCurrency, priceFormatter }}
		>
			{children}
		</CurrencyContext.Provider>
	);
};

export const useCurrency = () => useContext(CurrencyContext);
