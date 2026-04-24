import { FC, useState } from 'react';
import { useTranslations } from 'use-intl';
import { useDispatch, useSelector } from 'react-redux';
import { cartActions } from '../../store/actions';
import { cartSelectors } from './selectors/cartSelectors';
import { CartList } from './components/CartList';
import { Checkout } from './components/Checkout';
import { Button } from '../shared/components/ui/Button/Button';
import { BackButton } from '../shared/components/ui/Button/BackButton';

export const CartPage: FC = () => {
  const cartProducts = useSelector(cartSelectors.selectAll);
  const dispatch = useDispatch();
  const [isCheckoutStarted, setIsCheckoutStarted] = useState(false);
  const t = useTranslations('cart');

  if (!cartProducts || cartProducts.length < 1) {
    return (
      <div className="mt-6 flex flex-col items-center justify-center gap-6 sm:mt-8 xl:mt-14">
        <img
          src="images/cart-is-empty.webp"
          alt={t('empty')}
          className="w-full max-w-1/2 sm:max-w-1/3"
        />
        <h2 className="text-h2 text-primary dark:text-d-white text-center">
          {t('empty')}
        </h2>
      </div>
    );
  }

  return (
    <div>
      <BackButton className="mt-10" />
      <h1 className="text-h1 text-primary dark:text-d-white mt-6 sm:mt-4">
        {t('title')}
      </h1>
      {isCheckoutStarted ? (
        <div className="mt-6 flex flex-col items-center justify-center gap-6 sm:mt-8 xl:mt-14">
          <div className="flex flex-col items-center gap-2">
            <h2 className="text-h2 text-primary dark:text-d-white text-center">
              {t('checkoutNotImplemented')}
            </h2>
            <p className="text-body text-secondary dark:text-d-secondary text-center">
              {t('clearCartPrompt')}
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button
              onClick={() => setIsCheckoutStarted(false)}
              className="text-buttons shadow-elements dark:bg-d-surface2 dark:hover:bg-d-icons hover:shadow-primary text-primary dark:text-d-white flex h-12 flex-[1_1_auto] items-center justify-center bg-white px-8 shadow-inner transition dark:shadow-none"
            >
              {t('cancel')}
            </Button>
            <Button
              onClick={() => {
                dispatch(cartActions.clearCart());
                setIsCheckoutStarted(false);
              }}
              className="text-buttons bg-primary dark:bg-d-accent hover:shadow-hover-bs dark:hover:bg-d-hover-bs dark:text-d-white flex h-12 flex-[1_1_auto] items-center justify-center px-8 text-white transition hover:shadow-[0_3px_13px_0]"
            >
              {t('clearCart')}
            </Button>
          </div>
        </div>
      ) : (
        <div className="xl:pageGrid mt-8 flex flex-col gap-8">
          <CartList products={cartProducts} className="xl:col-span-16" />
          <Checkout
            className="h-fit xl:col-span-8"
            onCheckout={() => setIsCheckoutStarted(true)}
          />
        </div>
      )}
    </div>
  );
};
