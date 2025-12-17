import { NextRequest, NextResponse } from 'next/server';
import { paymentProcessorFactory } from '@/lib/payment';
import type { PaymentMethod, ApiResponse } from '@/types';

interface VerifyPaymentRequest {
  transactionId: string;
  paymentMethod: PaymentMethod;
}

export async function POST(request: NextRequest) {
  try {
    const body: VerifyPaymentRequest = await request.json();

    // Validate required fields
    if (!body.transactionId || !body.paymentMethod) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required fields: transactionId, paymentMethod',
          timestamp: Date.now(),
        },
        { status: 400 }
      );
    }

    // Check if payment method is available
    if (!paymentProcessorFactory.isMethodAvailable(body.paymentMethod)) {
      return NextResponse.json(
        {
          success: false,
          error: `Payment method '${body.paymentMethod}' is not available`,
          timestamp: Date.now(),
        },
        { status: 400 }
      );
    }

    // Get the payment processor
    const processor = paymentProcessorFactory.getProcessor(body.paymentMethod);

    // Verify the transaction status
    const result = await processor.verifyStatus({
      transactionId: body.transactionId,
      paymentMethod: body.paymentMethod,
    });

    const response: ApiResponse<typeof result> = {
      success: result.success,
      data: result,
      timestamp: Date.now(),
    };

    return NextResponse.json(response, {
      status: result.success ? 200 : 400,
    });
  } catch (error) {
    console.error('Payment verification error:', error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Payment verification failed',
        timestamp: Date.now(),
      },
      { status: 500 }
    );
  }
}
