# Swap Every Adjacent Pair

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2/yodalef/byte-golf-swap-pairs-20261228/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2/yodalef/byte-golf-swap-pairs-20261228/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2)

This entry reads the single input file, treats each LF-separated line independently, and exchanges neighbouring characters in pairs: the first with the second, the third with the fourth, and so on. When a line has an odd number of characters, its final character has no partner and simply stays where it is. Empty lines are kept rather than dropped, and the output ends every line, including the last one, with a line feed.

The important detail is what counts as a character. Spreading a JavaScript string iterates Unicode code points, so an emoji or another character outside the Basic Multilingual Plane moves as one unit instead of being torn into surrogate halves. Nothing else receives special treatment: spaces, tabs, control characters, and separators such as U+2028 are ordinary characters that take part in the swapping, because only the LF character marks a line boundary.

I kept the implementation deliberately plain. A short loop over each line is easy to verify at a glance, and ordinary readable code compresses nearly as well as contorted golf while being far less likely to hide an off-by-one mistake. The one piece of care is the trailing newline: splitting text that ends in LF produces a phantom empty piece, so that piece is removed before processing, which keeps a final newline from turning into an extra blank line.
