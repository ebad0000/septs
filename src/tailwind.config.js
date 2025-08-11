@keyframes reveal {
  0% {
    transform: scale(0.5);
    opacity: 0;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

.animate-reveal {
  animation: reveal 0.7s ease-out forwards;
}
