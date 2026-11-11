
#!/bin/bash

echo "======================================"
echo "Starting Automation Exercise Test Suite"
echo "======================================"

npx playwright test tests/ui/register-user.tc_001.spec.ts --headed
npx playwright test tests/ui/verify-login.tc_002.spec.ts --headed
npx playwright test tests/ui/verify-invalid-login.tc_003.spec.ts --headed
npx playwright test tests/ui/verify-logout.tc_004.spec.ts --headed
npx playwright test tests/ui/verify-registration-with-existing-email.tc_005.spec.ts --headed
npx playwright test tests/ui/verify-product-details.tc_006.spec.ts --headed
npx playwright test tests/ui/verify-product-search.tc_007.spec.ts --headed
npx playwright test tests/ui/verify-multiple-products-in-cart.tc_008.spec.ts --headed
npx playwright test tests/ui/remove-product-from-cart.tc_009.spec.ts --headed
npx playwright test tests/ui/verify-product-quantity-in-cart.tc_010.spec.ts --headed
npx playwright test tests/ui/verify-order-placement-and-payment.tc_011.spec.ts --headed

echo "======================================"
echo "Test suite execution completed!"
echo "======================================"
