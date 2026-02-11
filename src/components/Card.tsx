import { ReactNode } from 'react';
import { View } from 'react-native';

type CardProps = {
  children: ReactNode;
  className?: string;
};

export default function Card({ children, className = '' }: CardProps) {
  return <View className={`rounded-3xl bg-white/90 p-4 shadow-sm ${className}`}>{children}</View>;
}
