//data {currency:'',amount:''}
const currencyFormatter = data =>{
    return (data.amount * 100/100).toLocaleString(data.currency,{
        style:'currency',
        currency:data.currency,
    })
};

const stripeCurrencyFormatter = data =>{
    return (data.amount /100).toLocaleString(data.currency,{
        style:'currency',
        currency:data.currency,
    })
};

const AdminCurrencyFormatter = data =>{
    return (data.amount /100).toLocaleString(data.currency,{
        style:'currency',
        currency:'inr',
    })
};

module.exports={currencyFormatter,stripeCurrencyFormatter,AdminCurrencyFormatter};