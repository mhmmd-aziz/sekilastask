<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class CardMoved extends Notification
{
    use Queueable;

    public $card;
    public $mover;
    public $newStepName;

    /**
     * Create a new notification instance.
     */
    public function __construct($card, $mover, $newStepName)
    {
        $this->card = $card;
        $this->mover = $mover;
        $this->newStepName = $newStepName;
    }

    /**
     * Get the notification's delivery channels.
     *
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['database'];
    }

    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            'type' => 'moved',
            'title' => 'Status Berubah: ' . $this->card->title,
            'message' => "Kartu dipindahkan ke '{$this->newStepName}' oleh {$this->mover->name}",
            'link' => route('tasks.show', $this->card->task->uuid),
            'card_id' => $this->card->id,
            'actor_id' => $this->mover->id,
            'actor_name' => $this->mover->name,
            'created_at' => now(),
        ];
    }
}
